import { NextRequest, NextResponse } from 'next/server';
import { InvalidWebhookSignatureError, WebhookSignatureValidator } from 'mercadopago';
import { UserError } from '@/lib/errors';
import { confirmFromPayment } from '@/lib/mercadopago';

// POST: Mercado Pago avisa que un pago cambio. Solo se atienden avisos con firma valida
export async function POST(req: NextRequest) {
  const secret = process.env.MP_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: 'Avisos sin configurar.' }, { status: 503 });

  const params = req.nextUrl.searchParams;
  const dataId = params.get('data.id');
  try {
    WebhookSignatureValidator.validate({
      xSignature: req.headers.get('x-signature'),
      xRequestId: req.headers.get('x-request-id'),
      dataId,
      secret,
    });
    if (params.get('type') === 'payment' && dataId) await confirmFromPayment(dataId);
    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err instanceof InvalidWebhookSignatureError) return NextResponse.json({ error: 'Firma inválida.' }, { status: 401 });
    console.error('Aviso de Mercado Pago:', err);
    // Un pago que no corresponde no se arregla reintentando; un fallo nuestro si
    return NextResponse.json({ ok: false }, { status: err instanceof UserError ? 200 : 500 });
  }
}
