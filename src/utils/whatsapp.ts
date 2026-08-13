import { CartItem, CustomerDetails, Product, WeightVariant } from '../types';
import { siteConfig } from '../config';
import { formatPrice } from './formatters';

/**
 * Builds the WhatsApp order message for the cart items & customer info.
 */
export function buildWhatsAppMessage(cartItems: CartItem[], customer: CustomerDetails): string {
  let totalOrder = 0;
  
  const itemsText = cartItems.map((item, index) => {
    const itemTotal = item.selectedWeight.price * item.quantity;
    totalOrder += itemTotal;

    return `${index + 1}. ${item.product.name}
الوزن: ${item.selectedWeight.label}
الكمية: ${item.quantity}
سعر الوحدة: ${formatPrice(item.selectedWeight.price)}
الإجمالي: ${formatPrice(itemTotal)}`;
  }).join('\n\n');

  const notesText = customer.notes && customer.notes.trim() !== '' 
    ? customer.notes.trim() 
    : 'لا يوجد';

  const message = `السلام عليكم،
أرغب في طلب المنتجات التالية من ${siteConfig.brandName}:

${itemsText}

--------------------

إجمالي الطلب: ${formatPrice(totalOrder)}

بيانات العميل:
الاسم: ${customer.name}
رقم الهاتف: ${customer.phone}

ملاحظات:
${notesText}

طريقة الاستلام:
الاستلام من محل ${siteConfig.shortName}.`;

  return message;
}

/**
 * Builds a quick single product WhatsApp order message.
 */
export function buildQuickWhatsAppMessage(
  product: Product, 
  selectedWeight: WeightVariant, 
  quantity: number,
  customer?: CustomerDetails
): string {
  const itemTotal = selectedWeight.price * quantity;

  let customerSection = '';
  if (customer && customer.name) {
    customerSection = `
بيانات العميل:
الاسم: ${customer.name}
رقم الهاتف: ${customer.phone || 'غير مدخل'}
${customer.notes ? `ملاحظات: ${customer.notes}` : ''}`;
  }

  const message = `السلام عليكم،
أرغب في طلب المنتج التالي من ${siteConfig.brandName}:

1. ${product.name}
الوزن: ${selectedWeight.label}
الكمية: ${quantity}
سعر الوحدة: ${formatPrice(selectedWeight.price)}
الإجمالي: ${formatPrice(itemTotal)}

--------------------

إجمالي الطلب: ${formatPrice(itemTotal)}
${customerSection}
طريقة الاستلام:
الاستلام من محل ${siteConfig.shortName}.`;

  return message;
}

/**
 * Opens WhatsApp web or app with encoded message text.
 */
export function openWhatsApp(message: string, rawNumber?: string) {
  const num = (rawNumber || siteConfig.whatsappNumber).replace(/[^\d]/g, '');
  const encoded = encodeURIComponent(message);
  const url = `https://wa.me/${num}?text=${encoded}`;
  window.open(url, '_blank');
}
