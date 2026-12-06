import './Email.css'
import Livro from '../../assets/imgs/livros-empilhados.png';
import leitora from '../../assets/imgs/leitora.png';
import ilustracao from '../../assets/imgs/ilustracao-email.svg';



export default function Login() {
  return (

  
  <main>
    <section className="email_home">
      <img
        className="livros_decor_email"
        src={Livro}
        alt=""
      />
      <img
        className="leitora_decor_email"
        src={leitora}  
        alt=""
      />
      <div className="container_ger">
        <form className="box_email" action="#" method="post">
          <img
            className="ilustracao_email"
            src={ilustracao}
            alt="Estante em formato de E e uma leitora sentada sobre uma pilha de livros"
          />
          <label className="label_email" htmlFor="email">
            Seu e-mail
          </label>
          <input
            className="campo_email"
            id="email"
            name="email"
            type="email"
            placeholder="Insira seu e-mail...."
            autoComplete="email"
            required="#"
          />
          <button className="botao_enviar" type="submit">
            Enviar
          </button>
        </form>
      </div>
    </section>
  </main>
 


  )}
