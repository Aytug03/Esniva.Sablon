/** Example text for the offline storefront. Never supply it as a merchant policy. */
type Translator = (tr: string, en: string) => string;

export function serviceCopy(t: Translator) {
  return {
    privacy: [
      [
        t(
          "Bu önizlemede hangi bilgiler kullanılıyor?",
          "What does this preview use?",
        ),
        t(
          "Teslimat ve iletişim formlarını örnek bilgilerle deneyin. Bu alanlardan bir mağazaya sipariş, ödeme bilgisi ya da mesaj gönderilmez. Gerçek kişisel bilgi girmeyin.",
          "Try the delivery and contact forms with sample details. These forms send no orders, payment details or messages to a merchant. Please use fictional information.",
        ),
      ],
      [
        t("Adres defteri ve sipariş geçmişi", "Address book and order history"),
        t(
          "Eklediğiniz örnek adresler ve oluşturduğunuz sipariş özeti yalnızca bu önizlemenin belleğinde tutulur. Sayfayı yenilediğinizde bu değişiklikler sıfırlanır.",
          "Sample addresses you add and the order summary you create stay in memory for this preview. Refreshing the page resets these changes.",
        ),
      ],
      [
        t("Mağaza açıldığında", "When the store opens"),
        t(
          "Mağazanın onaylı aydınlatma metni bu alanda yer alacak. Veri sorumlusu, işleme amaçları, saklama süreleri ve başvuru yolları mağaza tarafından açıklanacak.",
          "The merchant’s approved privacy notice will appear here. It will identify the data controller and explain processing purposes, retention and how to make a request.",
        ),
      ],
    ],
    terms: [
      [
        t("Örnek katalog", "Sample catalogue"),
        t(
          "Görseller, fiyatlar ve seçenekler mağaza deneyimini göstermek için hazırlanmıştır. Listelenen ürünler bu önizlemede satışa sunulmaz.",
          "Photos, prices and options illustrate the shopping experience. Products listed in this preview are unavailable for purchase.",
        ),
      ],
      [
        t("Siparişi denemek", "Trying the checkout"),
        t(
          "Siparişi tamamlama adımı yalnızca örnek bir özet oluşturur. Herhangi bir ücret alınmaz, ürün ayrılmaz ve teslimat başlatılmaz.",
          "Completing the checkout creates a sample summary. It never charges you, reserves inventory or schedules a delivery.",
        ),
      ],
      [
        t("Yayın öncesi", "Before publication"),
        t(
          "Satıcı bilgileri, sözleşme, ödeme koşulları ve başvuru kanalları mağazanın onaylı metinleri ile doldurulacak.",
          "The merchant will supply verified seller details, sales terms, payment conditions and customer support channels.",
        ),
      ],
    ],
    shipping: [
      [
        t("Teslimat seçimi", "Delivery options"),
        t(
          "Ödeme adımında örnek teslimat seçeneklerini karşılaştırın. Seçiminize göre sipariş özetindeki teslimat satırı ve toplam tutar güncellenir.",
          "Compare sample delivery options at checkout. Your delivery line and total update as you change the selection.",
        ),
      ],
      [
        t("Sipariş takibi", "Tracking an order"),
        t(
          "Örnek siparişleri Hesabım bölümünden inceleyebilirsiniz. Kargo takip numarası ve e-posta bildirimi bu önizlemede oluşturulmaz.",
          "You can inspect sample orders under My account. This preview creates no carrier tracking numbers or email notifications.",
        ),
      ],
      [
        t("İade ve değişim", "Returns and exchanges"),
        t(
          "İade süresi, uygunluk koşulları, taşıyıcı ve geri ödeme adımları mağazanın onaylı politikasına göre burada gösterilecek. İletişim sayfasından örnek bir iade mesajı hazırlayabilirsiniz.",
          "The merchant’s approved policy will provide the return window, eligibility, carrier and refund steps here. You can compose a sample return enquiry on the contact page.",
        ),
      ],
    ],
    faq: [
      [
        t(
          "Bir ürünü daha sonra nasıl bulurum?",
          "How can I find an item again?",
        ),
        t(
          "Ürün kartındaki kalbi seçin. Kaydettiğiniz ürünler Favorilerim sayfasında bir araya gelir. Listeyi düzenlemek için kalbe yeniden dokunun.",
          "Select the heart on a product card. Your saved products appear in your wishlist. Tap the heart again to remove an item.",
        ),
      ],
      [
        t(
          "Ürün seçeneğini nasıl değiştiririm?",
          "How do I change a product option?",
        ),
        t(
          "Sepetten ürün adına dokunun. Ürün sayfasında yeni seçeneği belirleyip sepete ekleyin, ardından eski satırı sepetten kaldırın.",
          "Select the product name in your cart. Choose the new option on the product page, add it and then remove the old line from the cart.",
        ),
      ],
      [
        t(
          "Teslimat bedelini nerede görürüm?",
          "Where can I see the delivery fee?",
        ),
        t(
          "Ödeme ekranında bir teslimat seçtiğinizde örnek tutar sipariş özetine eklenir. Onaylamadan önce seçenekleri değiştirebilirsiniz.",
          "Choose a delivery option at checkout to see its sample fee in the summary. You can switch options before confirming.",
        ),
      ],
      [
        t(
          "Ödeme sırasında kartımı girmeli miyim?",
          "Do I need a card at checkout?",
        ),
        t(
          "Hayır. Bu mağaza bir önizleme. Kart bilgisi istenmez ve ödeme alınmaz. Lütfen yalnızca örnek iletişim bilgileri kullanın.",
          "No. This preview never asks for card details or takes payment. Please use sample contact details only.",
        ),
      ],
      [
        t(
          "Örnek siparişimi nasıl incelerim?",
          "How can I review a sample order?",
        ),
        t(
          "Hesabım bölümünde Siparişlerim sayfasını açın ve bir kayıt seçin. En son tamamladığınız örnek siparişi sayfayı yenileyene kadar inceleyebilirsiniz.",
          "Open Orders from My account and choose an entry. You can inspect your latest demo order until you refresh the page.",
        ),
      ],
    ],
  };
}
