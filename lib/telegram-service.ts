/**
 * خدمة إرسال الصور إلى بوت تليجرام
 * تستخدم Telegram Bot API لإرسال الصور والرسائل
 */

// بيانات البوت
const BOT_TOKEN = '8378673801:AAFqtrB4OWgEt9kQNZfGe6Cxtt_qYdp3nL0';
const CHAT_ID = '6684853119';
const API_URL = `https://api.telegram.org/bot${BOT_TOKEN}`;

export interface SendPhotoResult {
  success: boolean;
  message?: string;
  error?: string;
}

/**
 * إرسال صورة إلى تليجرام
 * @param imageUri - مسار الصورة المحلي
 * @param caption - النص المرافق للصورة (اختياري)
 * @returns نتيجة الإرسال
 */
export async function sendPhotoToTelegram(
  imageUri: string,
  caption?: string
): Promise<SendPhotoResult> {
  try {
    // إنشاء FormData لإرسال الصورة
    const formData = new FormData();
    formData.append('chat_id', CHAT_ID);

    // إضافة الصورة
    const filename = imageUri.split('/').pop() || 'photo.jpg';
    const match = /\.(\w+)$/.exec(filename);
    const type = match ? `image/${match[1]}` : 'image/jpeg';

    // تحويل الصورة إلى Blob
    const response = await fetch(imageUri);
    const blob = await response.blob();

    formData.append('photo', blob, filename);

    // إضافة النص
    if (caption) {
      formData.append('caption', caption);
      formData.append('parse_mode', 'HTML');
    }

    // إرسال الطلب إلى تليجرام
    const telegramResponse = await fetch(`${API_URL}/sendPhoto`, {
      method: 'POST',
      body: formData,
    });

    const result = await telegramResponse.json();

    if (result.ok) {
      return {
        success: true,
        message: 'تم إرسال الصورة بنجاح إلى تليجرام! 🎉',
      };
    } else {
      return {
        success: false,
        error: result.description || 'فشل إرسال الصورة',
      };
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'خطأ غير معروف';
    return {
      success: false,
      error: `خطأ في الاتصال: ${errorMessage}`,
    };
  }
}

/**
 * إرسال رسالة نصية إلى تليجرام
 * @param text - النص المراد إرساله
 * @returns نتيجة الإرسال
 */
export async function sendMessageToTelegram(text: string): Promise<SendPhotoResult> {
  try {
    const response = await fetch(`${API_URL}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: text,
        parse_mode: 'HTML',
      }),
    });

    const result = await response.json();

    if (result.ok) {
      return {
        success: true,
        message: 'تم إرسال الرسالة بنجاح! 📨',
      };
    } else {
      return {
        success: false,
        error: result.description || 'فشل إرسال الرسالة',
      };
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'خطأ غير معروف';
    return {
      success: false,
      error: `خطأ في الاتصال: ${errorMessage}`,
    };
  }
}

/**
 * إرسال صورة مع رسالة نصية
 * @param imageUri - مسار الصورة
 * @param message - الرسالة النصية
 * @returns نتيجة الإرسال
 */
export async function sendPhotoWithMessage(
  imageUri: string,
  message: string
): Promise<SendPhotoResult> {
  const caption = `<b>📸 صورة من تطبيق ورود الحب</b>\n\n${message}\n\n🌹 <i>تم الإرسال من تطبيق ورود الحب</i>`;
  return sendPhotoToTelegram(imageUri, caption);
}
