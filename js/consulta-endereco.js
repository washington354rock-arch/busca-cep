let cep = document.querySelector('#cep');
let rua = document.querySelector('#rua');
let Bairro = document.querySelector('#Bairro');
let Cidade = document.querySelector('#Cidade');
let Estado = document.querySelector('#Estado');

cep.value =  '01001000';

cep.addEventListener('blur',function(e) {
    let cep= e.target.value;
   let script= document.createElement('script');
   script.src= 'https://viacep.com.br/ws/'+cep+'/json/?callback=popularForm';
   document.body.appendChild(script);
});

function popularForm(resposta) {

    if("erro" in resposta){
        alert('cep não encontrado')
        return;
    }

    console.log('resposta')
    rua.value = resposta.logradouro;
    Bairro.value = resposta.bairro;
    Cidade.value = resposta.localidade;
    Estado.value= resposta.uf;

}