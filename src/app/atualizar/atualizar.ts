import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Funcionario } from '../services/funcionario';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-atualizar',
  standalone: false,
  templateUrl: './atualizar.html',
  styleUrl: './atualizar.css'
})




export class Atualizar {
  idUsuario: any;
  usuario: any;

constructor(private funcionarios: Funcionario,
   private route: Router,
   private Activatedrouter: ActivatedRoute,
  ) {}

 formFuncionario = new FormGroup({
    nome: new FormControl('', [Validators.required, Validators.minLength(3)]),
    sobrenome: new FormControl('', [Validators.required, Validators.minLength(3)]),
    sexo: new FormControl('', Validators.required),
    dtNascimento: new FormControl('', Validators.required),
    grauEscolaridade: new FormControl('', Validators.required),
    endereco: new FormControl('', Validators.required),
    foto: new FormControl('', Validators.required),
    valorPassagem: new FormControl('', Validators.required),
    optouVT: new FormControl('', Validators.required),
    cargo: new FormControl('', Validators.required),
    salario: new FormControl('', Validators.required),
    dataInicio: new FormControl('', Validators.required),
    dataDemissao: new FormControl(null),
    });

  


  ngOnInit() {
    this.Activatedrouter.paramMap.subscribe(params => {
      this.idUsuario = params.get('id');
      this.getUserDetails(this.idUsuario);
    });
  }

    getUserDetails(id: string) {
    return this.funcionarios.getUserById(id).subscribe((data: any) => {
      this.usuario = data;
      const parsedData = {
        ...data,
        optouVT: data.optouVT !== null ? Boolean(data.optouVT) : '',
      };
      this.formFuncionario.patchValue(parsedData);
    });
  }


    enviar(){
      this.funcionarios.atualizarUserById(this.idUsuario, this.formFuncionario.value).subscribe((data) => {
        console.log(data);
      })
      this.route.navigate(['/lista']);
    }


}
