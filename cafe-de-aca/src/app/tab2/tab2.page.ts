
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
}
