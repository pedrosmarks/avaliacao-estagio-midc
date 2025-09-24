import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  pets: any[] = [];
  servicosPet: any[] = [];
  petSelecionado: any = null;
  mostrarHistorico = false;
  mostrarModalServico = false;
  
  novoPet = {
    nome: '',
    especie: '',
    tutor: ''
  };

  novoServico = {
    descricao: ''
  };

  busca = '';
  filtroEspecie = '';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.carregarPets();
  }

  carregarPets() {
    let url = 'http://localhost:8000/pets';
    let params = [];
    
    if (this.busca) {
      params.push('busca=' + this.busca);
    }
    if (this.filtroEspecie) {
      params.push('especie=' + this.filtroEspecie);
    }
    
    if (params.length > 0) {
      url += '?' + params.join('&');
    }

    this.http.get<any[]>(url).subscribe({
      next: (data) => {
        this.pets = data;
      },
      error: (err) => {
        alert('Erro ao carregar pets');
      }
    });
  }

  buscarPets() {
    this.carregarPets();
  }

  cadastrarPet() {
    if (!this.novoPet.nome || !this.novoPet.especie || !this.novoPet.tutor) {
      alert('Preencha todos os campos!');
      return;
    }

    this.http.post('http://localhost:8000/pets', this.novoPet).subscribe({
      next: (data) => {
        alert('Pet cadastrado!');
        this.novoPet = { nome: '', especie: '', tutor: '' };
        this.carregarPets();
      },
      error: (err) => {
        alert('Erro ao cadastrar pet');
      }
    });
  }

  excluirPet(pet: any) {
    if (confirm('Excluir pet ' + pet.nome + '?')) {
      this.http.delete('http://localhost:8000/pets/' + pet.id).subscribe({
        next: (data) => {
          alert('Pet excluído!');
          this.carregarPets();
        },
        error: (err) => {
          alert('Erro ao excluir pet');
        }
      });
    }
  }

  verHistorico(pet: any) {
    this.petSelecionado = pet;
    this.http.get<any[]>('http://localhost:8000/pets/' + pet.id + '/servicos').subscribe({
      next: (data) => {
        this.servicosPet = data;
        this.mostrarHistorico = true;
      },
      error: (err) => {
        alert('Erro ao carregar histórico');
      }
    });
  }

  fecharHistorico() {
    this.mostrarHistorico = false;
  }

  abrirModalServico(pet: any) {
    this.petSelecionado = pet;
    this.novoServico = { descricao: '' };
    this.mostrarModalServico = true;
  }

  fecharModalServico() {
    this.mostrarModalServico = false;
  }

  adicionarServico() {
    if (!this.novoServico.descricao) {
      alert('Digite a descrição do serviço!');
      return;
    }

    this.http.post('http://localhost:8000/pets/' + this.petSelecionado.id + '/servicos', this.novoServico).subscribe({
      next: (data) => {
        alert('Serviço adicionado!');
        this.fecharModalServico();
      },
      error: (err) => {
        alert('Erro ao adicionar serviço');
      }
    });
  }

  formatarData(data: string): string {
    return new Date(data).toLocaleDateString('pt-BR');
  }
}