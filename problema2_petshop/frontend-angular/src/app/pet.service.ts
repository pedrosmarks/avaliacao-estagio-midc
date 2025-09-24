import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Pet {
  id: number;
  nome: string;
  especie: string;
  tutor: string;
  criado_em: string;
}

export interface Servico {
  id: number;
  pet_id: number;
  descricao: string;
  data: string;
}

@Injectable({
  providedIn: 'root'
})
export class PetService {
  private apiUrl = 'http://localhost:8000';

  constructor(private http: HttpClient) {}

  getPets(busca?: string, especie?: string): Observable<Pet[]> {
    let params = '';
    if (busca) params += `busca=${busca}&`;
    if (especie) params += `especie=${especie}&`;
    
    return this.http.get<Pet[]>(`${this.apiUrl}/pets?${params}`);
  }

  createPet(pet: {nome: string, especie: string, tutor: string}): Observable<Pet> {
    return this.http.post<Pet>(`${this.apiUrl}/pets`, pet);
  }

  deletePet(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/pets/${id}`);
  }

  addServico(petId: number, servico: {descricao: string}): Observable<Servico> {
    return this.http.post<Servico>(`${this.apiUrl}/pets/${petId}/servicos`, servico);
  }

  getServicos(petId: number, limite: number = 5): Observable<Servico[]> {
    return this.http.get<Servico[]>(`${this.apiUrl}/pets/${petId}/servicos?limite=${limite}`);
  }
}