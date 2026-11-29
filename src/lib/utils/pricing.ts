import { convertToBanglaNumber } from "@/lib/utils";
import type { CourseDiscount, CoursePricing } from "@/types/course";

export const calculateFeeAfterDiscount = (
  fee: number,
  discount?: CourseDiscount,
) => {
  if (!discount || fee <= 0) return fee;
  return discount.type === "amount"
    ? fee - discount.value
    : fee - (fee * discount.value) / 100;
};

export const formatDiscountAmount = (discount: CourseDiscount) => {
  return discount.type === "amount"
    ? `৳${convertToBanglaNumber(discount.value)}/-`
    : `${convertToBanglaNumber(discount.value)}%`;
};

export type EffectivePrice = {
  fee: number;
  feeAfterDiscount: number;
  isDiscountActive: boolean;
  discount?: CourseDiscount;
};

export const getEffectivePrice = (pricing: CoursePricing): EffectivePrice => {
  const { fee, discount } = pricing;
  const feeAfterDiscount = calculateFeeAfterDiscount(fee, discount);

  let isDiscountActive = false;
  if (discount && feeAfterDiscount > 0 && feeAfterDiscount < fee) {
    if (discount.endDate) {
      // `endDate` is a date-only string. Pin it to Bangladesh time so the server
      // and every browser agree on when the offer ends.
      const endOfDay = new Date(`${discount.endDate}T23:59:59.999+06:00`);
      isDiscountActive = new Date() <= endOfDay;
    } else {
      isDiscountActive = true;
    }
  }

  return { fee, feeAfterDiscount, isDiscountActive, discount };
};
