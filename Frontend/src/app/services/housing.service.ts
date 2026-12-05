import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {map} from 'rxjs/operators';
import { IPropertyBase } from '../model/ipropertybase';
import { Property } from '../model/property';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root',
})
export class HousingService {
  constructor (private http: HttpClient) {}

  getProperty(id: number) {
    return this.getAllProperties().pipe(
       map(propertiesArray => {
          return propertiesArray.find(p => p.Id === id);
       })
    );
  }

  getAllProperties(SellRent?: number): Observable<IPropertyBase[]> {
      return this.http.get<any[]>('/data/properties.json').pipe(
          map((data) => {
            const propertiesArray: IPropertyBase[] = [];
            const localProperties = this.getStoredProperties();

          if (localProperties) {
            for (const id in localProperties) {
              if (SellRent) {
                if (localProperties.hasOwnProperty(id) && localProperties[id].SellRent === SellRent) {
                  propertiesArray.push(localProperties[id]);
                }
              } 
              else {
                propertiesArray.push(localProperties[id]);
              }
            }
          }

          for (const id in data) {
            if (SellRent) {
              if (data.hasOwnProperty(id) && data[id].SellRent === SellRent) {
                propertiesArray.push(data[id]);
              }
            } 
            else {
              propertiesArray.push(data[id]);
            }
          }
          return propertiesArray;
          })
        );
  }

  addProperty(property: Property) {
    const newProperties = [property, ...this.getStoredProperties()];
    localStorage.setItem('newProp', JSON.stringify(newProperties));
  }

  private getStoredProperties(): IPropertyBase[] {
    const storedProperties = localStorage.getItem('newProp');
    if (storedProperties === null) {
      return [];
    }

    const parsed: unknown = JSON.parse(storedProperties);
    if (Array.isArray(parsed)) {
      return parsed as IPropertyBase[];
    }
    if (parsed !== null && typeof parsed === 'object') {
      return [parsed as IPropertyBase];
    }
    if (parsed === null) {
      return [];
    }

    throw new Error('Stored newProp data must be a property object or an array of properties.');
  }

  newPropID(){
    if(localStorage.getItem('PID')){
        const savedId = localStorage.getItem('PID');
        const nextId = savedId === null ? 1 : Number(savedId) + 1;
       localStorage.setItem('PID', String(nextId));
       return nextId;
    }
    else{
        localStorage.setItem('PID', '101');
        return 101;
    }
  }
}
