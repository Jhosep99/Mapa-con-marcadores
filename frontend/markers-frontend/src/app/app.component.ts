import { Component, OnInit } from '@angular/core';
import * as L from 'leaflet';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

import { MarkerService } from './services/marker.service';
import { Marker } from './models/marker';
import { MarkerDialogComponent } from './components/marker-dialog/marker-dialog.component';
import { ConfirmDialogComponent } from './components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    MatDialogModule,
    MarkerDialogComponent,
    ConfirmDialogComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {

  map!: L.Map;

  constructor(
    private markerService: MarkerService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.initMap();
    this.loadMarkers();
  }

  //MAPA

  initMap(): void {
    this.map = L.map('map').setView([2.45, -76.6], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap'
    }).addTo(this.map);

    //CLICK EN MAPA PARA AGREGAR
    this.map.on('click', (e: any) => {
      this.addMarker(e.latlng.lat, e.latlng.lng);
    });
  }

  //CARGAR MARCADORES

  loadMarkers(): void {

    // Limpiar Marcadores Anteriores
    this.map.eachLayer(layer => {
      if (layer instanceof L.Marker) {
        this.map.removeLayer(layer);
      }
    });

    this.markerService.getAll().subscribe((markers: Marker[]) => {
      markers.forEach(marker => this.drawMarker(marker));
    });
  }

  drawMarker(marker: Marker): void {

    const popupHtml = `
      <strong>${marker.name}</strong><br/><br/>
      <button id="edit-${marker.id}">Editar</button>
      <button id="delete-${marker.id}">Eliminar</button>
    `;

    const leafletMarker = L.marker([marker.lat, marker.lng]).addTo(this.map);
    leafletMarker.bindPopup(popupHtml);

    leafletMarker.on('popupopen', () => {

      const editBtn = document.getElementById(`edit-${marker.id}`);
      const deleteBtn = document.getElementById(`delete-${marker.id}`);

      if (editBtn) {
        editBtn.onclick = () => this.editMarker(marker);
      }

      if (deleteBtn) {
        deleteBtn.onclick = () => this.confirmDelete(marker);
      }
    });
  }

  //AGREGAR

  addMarker(lat: number, lng: number): void {
    const dialogRef = this.dialog.open(MarkerDialogComponent, {
      width: '300px',
      data: { name: '' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.markerService.create({ name: result, lat, lng })
          .subscribe(() => this.loadMarkers());
      }
    });
  }

  //EDITAR

  editMarker(marker: Marker): void {
    const dialogRef = this.dialog.open(MarkerDialogComponent, {
      width: '300px',
      data: { name: marker.name }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.markerService.update(marker.id!, {
          ...marker,
          name: result
        }).subscribe(() => this.loadMarkers());
      }
    });
  }

  //ELIMINAR

  confirmDelete(marker: Marker): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '350px',
      data: {
        title: 'Eliminar marcador',
        message: `¿Deseas eliminar el marcador "${marker.name}"?`,
        confirmText: 'Eliminar',
        cancelText: 'Cancelar'
      }
    });

    dialogRef.afterClosed().subscribe((confirmed: boolean) => {
      if (confirmed && marker.id) {
        this.markerService.delete(marker.id)
          .subscribe(() => this.loadMarkers());
      }
    });
  }
}

