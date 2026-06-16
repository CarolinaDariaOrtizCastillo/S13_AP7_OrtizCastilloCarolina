import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { HomeComponent } from './pages/home/home';
import { Almacen } from './pages/almacen/almacen';
import { Despacho } from './pages/despacho/despacho';
import { Postventa } from './pages/postventa/postventa';

@NgModule({
  declarations: [App, HomeComponent, Almacen, Despacho, Postventa],
  imports: [BrowserModule, AppRoutingModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
