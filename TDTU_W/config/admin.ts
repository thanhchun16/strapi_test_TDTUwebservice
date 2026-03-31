import type { Core } from '@strapi/strapi';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Admin => ({
  auth: {
    secret: env('ADMIN_JWT_SECRET'),
  },
  apiToken: {
    salt: env('API_TOKEN_SALT'),
  },
  transfer: {
    token: {
      salt: env('TRANSFER_TOKEN_SALT'),
    },
  },
  secrets: {
    encryptionKey: env('ENCRYPTION_KEY'),
  },
  flags: {
    nps: env.bool('FLAG_NPS', true),
    promoteEE: env.bool('FLAG_PROMOTE_EE', true),
  },

  // Cấu hình Preview cho trang Global
  preview: {
    enabled: true, // Kích hoạt tính năng [1]
    config: {
      allowedOrigins: [env('STRAPI_ADMIN_CLIENT_PREVIEW_URL')], // Tên miền được phép [1]
      
      async handler(uid, { document, locale, status }) {
        if (uid === 'api::global.global') {
          // Tạo URL trỏ về trang chủ Frontend
          const url = new URL('/', env('STRAPI_ADMIN_CLIENT_PREVIEW_URL'));
          
          // Gửi kèm mã bí mật để Frontend xác thực [3]
          url.searchParams.set('secret', env('PREVIEW_SECRET'));
          
          // Nếu là bản nháp, thêm tham số preview [4, 5]
          if (status === 'draft') {
            url.searchParams.set('preview', 'true');
          }
          
          return url.toString();
        }
        return null; // Ẩn nút Preview với các loại nội dung khác [6]
      },
    },
  },
});

export default config;
