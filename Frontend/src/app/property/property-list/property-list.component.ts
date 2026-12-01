import { Component, OnInit, signal } from '@angular/core';
import {CommonModule} from '@angular/common';
import { PropertyCardComponent } from '../property-card/property-card.component';
import { HousingService } from '../../services/housing.service';
import { IPropertyBase } from '../../model/ipropertybase';
import { ActivatedRoute } from '@angular/router';


@Component({
  imports: [CommonModule, PropertyCardComponent],
  selector: 'app-property-list',
  styleUrl: './property-list.component.css',
  templateUrl: './property-list.component.html',
})

export class PropertyListComponent implements OnInit {
  SellRent = 1;
  properties = signal<IPropertyBase[]>([]);
  constructor(private route: ActivatedRoute, private housingService: HousingService) {}

  ngOnInit(): void {
      if(this.route.snapshot.url.toString()) {
        this.SellRent = 2;
      }
      this.housingService.getAllProperties(this.SellRent).subscribe(
          data=>{
            this.properties.set(data);
            // const savedProperty = localStorage.getItem('newProp');

            // if (savedProperty) {
            //   const newProperty = JSON.parse(savedProperty) as IPropertyBase;
            //   if (newProperty.SellRent === this.SellRent) {
            //     this.properties.update(properties => [newProperty, ...properties]);
            //   }
            // }
            console.log(data);
          },
          error=>{
            console.log(error);
          }
      );
    }
}