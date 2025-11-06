export interface AudienceCardData {
  id: string;
  gridArea: string; // نام منطقه‌ای که در CSS Grid اشغال می‌کند
  titleKey: string; // کلید برای i18next
  descriptionKey: string; // کلید برای i18next
}

// داده‌های جدید بر اساس تصویر ارسالی شما
export const audienceData: AudienceCardData[] = [
  {
    id: "1",
    gridArea: "topRight", // بالا سمت راست
    titleKey: "audience.interiorDesignClient.title",
    descriptionKey: "audience.interiorDesignClient.description",
  },
  {
    id: "2",
    gridArea: "topLeft", // بالا سمت چپ
    titleKey: "audience.homeDecorCustomers.title",
    descriptionKey: "audience.homeDecorCustomers.description",
  },
  {
    id: "3",
    gridArea: "middleRight", // وسط سمت راست
    titleKey: "audience.designFirms.title",
    descriptionKey: "audience.designFirms.description",
  },
  {
    id: "4",
    gridArea: "middleLeft", // وسط سمت چپ
    titleKey: "audience.furnitureStores.title",
    descriptionKey: "audience.furnitureStores.description",
  },
  {
    id: "5",
    gridArea: "bottomCenter", // پایین وسط
    titleKey: "audience.freelanceDesigners.title",
    descriptionKey: "audience.freelanceDesigners.description",
  },
];
