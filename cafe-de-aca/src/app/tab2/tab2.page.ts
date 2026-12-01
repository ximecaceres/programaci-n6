
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardContent,
  IonCardTitle,
  IonButton,
  IonBadge
} from '@ionic/angular';

import { PedidoService } from '../services/pedido.service';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardContent,
    IonCardTitle,
    IonButton,
    IonBadge
  ],
})
export class Tab2Page {

  private pedidoService = inject(PedidoService);
  private cdr = inject(ChangeDetectorRef);

  // Número de WhatsApp de la cafetería al que se enviarán los pedidos.
  private readonly numeroWhatsApp = '595974246696';

  productos: any[] = [];
  total = 0;

  ionViewWillEnter(): void {
    this.actualizarPedido();
  }

  actualizarPedido(): void {
    this.productos = [...this.pedidoService.obtenerProductos()];
    this.total = this.pedidoService.obtenerTotal();

    this.cdr.detectChanges();
  }

  aumentar(id: number): void {
    this.pedidoService.aumentar(id);
    this.actualizarPedido();
  }

  disminuir(id: number): void {
    this.pedidoService.disminuir(id);
    this.actualizarPedido();
  }

  eliminar(id: number): void {
    this.pedidoService.eliminar(id);
    this.actualizarPedido();
  }

  vaciarPedido(): void {
    this.pedidoService.vaciar();
    this.actualizarPedido();
  }

  formatearPrecio(precio: number): string {
    return 'Gs. ' + new Intl.NumberFormat('es-PY').format(precio);
  }

  // Prepara el pedido del cliente y lo abre en WhatsApp para enviarlo.
  enviarPedidoWhatsApp(): void {

    // Si el pedido está vacío, no permite continuar.
    if (this.productos.length === 0) {
      return;
    }

    // Recorre los productos y prepara sus nombres, cantidades y precios.
    const detalleProductos = this.productos.map((producto) => {

      // Calcula cuánto cuesta cada producto según su cantidad.
      const subtotal = producto.precio * producto.cantidad;

      return [
        `• ${producto.cantidad} x ${producto.nombre}`,
        `  Precio unitario: ${this.formatearPrecio(producto.precio)}`,
        `  Subtotal: ${this.formatearPrecio(subtotal)}`
      ].join('\n');

    }).join('\n\n');

    // Junta toda la información del pedido en un solo mensaje.
    const mensaje = [
      '¡Hola! Quisiera realizar un pedido en Café de Acá. ☕',
      '',
      'Mi pedido:',
      '',
      detalleProductos,
      '',
      `TOTAL: ${this.formatearPrecio(this.total)}`,
      '',
      '¡Muchas gracias!'
    ].join('\n');

    // Prepara el enlace de WhatsApp con el número y el mensaje del pedido.
    const url = `https://wa.me/${this.numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;

    // Abre WhatsApp con el mensaje preparado para que el cliente lo envíe.
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}
