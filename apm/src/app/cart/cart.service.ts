import { computed, effect, Injectable, signal } from "@angular/core";
import { CartItem } from "./cart";
import { Product } from "../products/product";

@Injectable({
  providedIn: 'root'
})
export class CartService {
  cartItems = signal<CartItem[]>([]);
  cartCount = computed(() => this.cartItems()
  .reduce((accQty, item) => accQty + item.quantity, 0));

  subtotal = computed(() => this.cartItems()
  .reduce((accTotal, item) => accTotal+ (item.product.price * item.quantity), 0));
  
  deliveryFee = computed<number>(() => this.subtotal() > 50 ? 0 : 5.99);
  
  tax = computed(() => Math.round(this.subtotal() * 0.1075));
  
  total = computed(() => this.subtotal() + this.deliveryFee() + this.tax())
  eLength = effect(() => console.log(`Cart length: ${this.cartItems().length}`));
  
  addToCart(product: Product) :void {
    this.cartItems.update(items => [...items, { product, quantity: 1 }]);
  }

  updateQuantity(cartItem: CartItem, quantity: number): void {
    this.cartItems.update(items  => 
      items.map(item => item.product.id === cartItem.product.id ? 
        { ...item, quantity } : item));
  }

  removeFromCart(cartItem: CartItem): void {
    this.cartItems.update(items => items.filter(item => item.product.id !== cartItem.product.id));
  }
}
