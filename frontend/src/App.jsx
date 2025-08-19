function App() {
  
  //DECLARAÇAÃO DE VARIÁVEIS
  let nome = "Fiap";
  let apelido = "Fiapinho";
  let novoNome = nome.toUpperCase();

  //CRIANDO FUNÇÃO

  function soma(valor1,valor2){
    return valor1 + valor2
  }

  //ARROW FUNCTIOLN
  const desconto = (valor3, valor4) =>{
    return valor3 - valor4
  }

  function enviar(){
    alert(`Seja bem-vindo ${apelido}`)
  }

  return (
    <>
      <h1>Seja Bem-Vindo {novoNome} {apelido}</h1>
      <p> A soma da função é: {soma(10,8)}</p>
      <p>O desconto da Arrow function é: {desconto(90,30)}</p>
      <button onClick={enviar}>Clique aqui</button>
    </>
  )
}

export default App
