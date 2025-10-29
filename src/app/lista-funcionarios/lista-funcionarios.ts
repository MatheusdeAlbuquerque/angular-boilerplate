import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Funcionario } from '../services/funcionario';


@Component({
  selector: 'app-lista-funcionarios',
  standalone: false,
  templateUrl: './lista-funcionarios.html',
  styleUrl: './lista-funcionarios.css'
})


export class ListaFuncionarios implements OnInit {
  funcionariosLista: any[] = [];
  displayedColumns: string[] = ['nome', 'sobrenome', 'dtNascimento', 'salario', 'detalhes'];
  dataSource = [];


  constructor(private funcionario: Funcionario, private router: Router,  private route: ActivatedRoute) {
  }

  idUsuario: any = '';
  usuario: any
  

  ngOnInit(): void {
    this.getFuncionarios();
    this.route.paramMap.subscribe(params => {
      this.idUsuario = params.get('id');
      this.getUserDetails(this.idUsuario);
    });
  }

getUserDetails(id: string) {
    return this.funcionario.getUserById(id)
      .subscribe((data: any) => {
        this.usuario = data;
      });
  }


  funcionarios: any[] = [];

  getFuncionarios() {
    this.funcionario.getFuncionarios().subscribe((data: any) => {
      console.log(data);
      this.funcionariosLista = data;
      this.dataSource = data;
    });
  }

  detalhesFuncionarios(id: number) {
    this.router.navigate(['/detalhes', id]);
  }

  cadastrarFuncionario() {
    this.router.navigate(['/cadastrar']);
  }

  



}