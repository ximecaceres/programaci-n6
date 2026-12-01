
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PedidoService {

  private productos: any[] = [];

  obtenerProductos(): any[] {
    return this.productos;
  }

  agregar(producto: any): void {
    const existente = this.productos.find(p => p.id === producto.id);

    if (existente) {
      existente.cantidad++;
    } else {
      this.productos.push({
        ...producto,
        cantidad: 1
      });
    }
  }

  aumentar(id: number): void {
    const producto = this.productos.find(p => p.id === id);

    if (producto) {
      producto.cantidad++;
    }
  }

  disminuir(id: number): void {
    const producto = this.productos.find(p => p.id === id);

    if (producto && producto.cantidad > 1) {
      producto.cantidad--;
    } else {
      this.eliminar(id);
    }
  }

  eliminar(id: number): void {
    this.productos = this.productos.filter(p => p.id !== id);
  }

  vaciar(): void {
    this.productos = [];
  }

  obtenerTotal(): number {
    return this.productos.reduce(
      (total, p) => total + p.precio * p.cantidad, 0
    );
  }
}
