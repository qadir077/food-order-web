import { z } from "zod";

export const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  rememberMe: z.boolean().optional(),
});

export const registerSchema = z
  .object({
    fullName: z.string().min(2, "Full name must be at least 2 characters"),
    email: z.string().email("Enter a valid email address"),
    phone: z
      .string()
      .regex(/^[+]?[0-9\s-]{10,15}$/, "Enter a valid 10-digit mobile number"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Include at least one uppercase letter")
      .regex(/[0-9]/, "Include at least one number"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const forgotPasswordSchema = z.object({
  email: z.string().email("Enter the email linked to your NOIR account"),
});

export const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Include at least one uppercase letter")
      .regex(/[0-9]/, "Include at least one number"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(6, "Enter your current password"),
    newPassword: z
      .string()
      .min(8, "New password must be at least 8 characters")
      .regex(/[A-Z]/, "Include at least one uppercase letter")
      .regex(/[0-9]/, "Include at least one number"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const addressSchema = z.object({
  label: z.string().min(2, "Label is required (e.g. Home, Studio)"),
  recipientName: z.string().min(2, "Recipient name is required"),
  phone: z
    .string()
    .regex(/^[+]?[0-9\s-]{10,15}$/, "Enter a valid mobile number"),
  street: z.string().min(5, "Street address is required"),
  apartment: z.string().optional(),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  pincode: z.string().regex(/^[0-9]{6}$/, "Enter a valid 6-digit pincode"),
});

export const profileSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Valid email required"),
  phone: z
    .string()
    .regex(/^[+]?[0-9\s-]{10,15}$/, "Enter a valid mobile number"),
});

export const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email"),
  subject: z.string().min(3, "Subject is required"),
  message: z.string().min(10, "Tell us a bit more (min 10 characters)"),
});

export const adminFoodSchema = z.object({
  name: z.string().min(2, "Dish name is required"),
  subtitle: z.string().min(3, "Subtitle is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  category: z.enum([
    "burgers",
    "pizza",
    "pasta",
    "indian",
    "chinese",
    "asian",
    "desserts",
    "beverages",
    "healthy-food",
  ]),
  price: z.coerce.number().min(49, "Price must be at least ₹49"),
  originalPrice: z.coerce.number().optional(),
  prepTime: z.string().min(2, "Preparation time is required"),
  servingSize: z.string().min(2, "Serving size is required"),
  calories: z.coerce.number().min(10, "Calories must be positive"),
  diet: z.enum(["veg", "non-veg"]),
  image: z.string().min(1, "Image path or URL is required"),
  ingredientsText: z.string().min(3, "Enter comma-separated ingredients"),
  isSignature: z.boolean().optional(),
  isChefRecommended: z.boolean().optional(),
});

export const adminCouponSchema = z.object({
  code: z.string().min(3, "Coupon code must be at least 3 characters").toUpperCase(),
  title: z.string().min(3, "Title is required"),
  description: z.string().min(5, "Description is required"),
  discountType: z.enum(["percentage", "flat"]),
  discountValue: z.coerce.number().min(1, "Value must be positive"),
  minOrder: z.coerce.number().min(0),
  maxDiscount: z.coerce.number().optional(),
  expiresAt: z.string().min(4, "Expiry date is required"),
  active: z.boolean(),
});
