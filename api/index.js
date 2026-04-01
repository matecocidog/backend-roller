export default async function handler(req, res) {
  try {
    const {
      items,
      customerName,
      customerEmail,
      customerPhone,
      customerAddress,
      customerCity,
      customerProvince,
      customerPostalCode,
      customerDni
    } = req.body;

    const formattedItems = items.map(item => ({
      title: item.title,
      quantity: Number(item.quantity),
      unit_price: Number(item.unit_price),
      currency_id: "ARS"
    }));

    const response = await fetch("https://api.mercadopago.com/checkout/preferences", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: Bearer ${process.env.MP_ACCESS_TOKEN}
      },
      body: JSON.stringify({
        items: formattedItems,

        payer: {
          name: customerName,
          email: customerEmail
        },

        metadata: {
          customerName,
          customerEmail,
          customerPhone,
          customerAddress,
          customerCity,
          customerProvince,
          customerPostalCode,
          customerDni
        },

        external_reference: "order_" + Date.now(),

        back_urls: {
          success: "https://rollercoaster.lovable.app/success",
          failure: "https://rollercoaster.lovable.app/failure",
          pending: "https://rollercoaster.lovable.app/pending"
        },

        auto_return: "approved"
      })
    });

    const data = await response.json();

    res.status(200).json({
      init_point: data.init_point
    });

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
}
