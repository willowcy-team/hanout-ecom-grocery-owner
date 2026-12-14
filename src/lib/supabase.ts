// Import from shared @grocery/database package
import { getAdminSupabaseClient } from '@grocery/database'

// Export the admin supabase client instance
export const supabase = getAdminSupabaseClient()

// Re-export types from the shared package
export type { 
  Category,
  SubCategory,
  Product,
  Order,
  OrderItem,
  Customer,
  CartItem,
  Wishlist,
  OrderWithCustomerDetails
} from '@grocery/database'
