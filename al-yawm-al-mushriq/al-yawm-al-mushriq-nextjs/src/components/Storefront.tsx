  const whatsappCheckoutUrl = useMemo(() => {
    const lines = cart.map(
      (i) =>
        `- ${i.product.title} (${i.variant}) × ${i.qty} = ${(
          i.product.price * i.qty
        ).toFixed(2)} ر.س`
    );
    const msg = [
      `مرحباً ${STORE_INFO.name}، أود طلب:`,
      ...lines,
      `الإجمالي: ${cartTotal.toFixed(2)} ر.س`,
      `الفرع: ${STORE_INFO.mapsUrl}`,
    ].join("\n");
    return `https://wa.me/${STORE_INFO.whatsapp}?text=${encodeURIComponent(msg)}`;
  }, [cart, cartTotal]);
