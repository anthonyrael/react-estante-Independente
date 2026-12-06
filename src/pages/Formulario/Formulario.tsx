import './Formulario.css';
import Livro from '../../assets/imgs/a-casa-das-mares.png';


export default function Formulario() {
  return (
<main className="container_ger container_main">
  <section className="box_form">
        
    <p className="sobretitulo">Envie seu livro</p>
    <h1>Compartilhe sua história.</h1>
    <p className="texto_apoio">
      Preencha os dados do livro e envie os arquivos para publicação na
      Entrelinhas.
    </p>
    <form className="form_envio" action="#" method="post">
      <div className="campo_form">
        <label htmlFor="nome">Nome</label>
        <input
          type="text"
          id="nome"
          name="nome"
          placeholder="Seu nome completo"
        />
      </div>
      <div className="campo_form">
        <label htmlFor="email">E-mail</label>
        <div className="box_email">
          <input
            type="email"
            id="email"
            name="email"
            placeholder="seuemail@exemplo.com"
          />
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect width={20} height={16} x={2} y={4} rx={2} />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
        </div>
      </div>
      <div className="campo_form">
        <label htmlFor="telefone">Telefone</label>
        <input
          type="tel"
          id="telefone"
          name="telefone"
          placeholder="(00) 00000-0000"
        />
      </div>
      <div className="campo_form">
        <label htmlFor="capa">Capa do livro</label>
        <div className="campo_arquivo">
          <span>Arraste a capa aqui ou selecione um arquivo</span>
          <input type="file" id="capa" name="capa" accept="image/*" />
        </div>
      </div>
      <div className="campo_form">
        <label htmlFor="pdf">Arquivo PDF do livro</label>
        <div className="campo_arquivo">
          <span>Arraste o PDF aqui ou selecione um arquivo</span>
          <input
            type="file"
            id="pdf"
            name="pdf"
            accept=".pdf,application/pdf"
          />
        </div>
      </div>
      <div className="campo_form">
        <label htmlFor="descricao">Descrição do livro</label>
        <textarea
          id="descricao"
          name="descricao"
          placeholder="Conta um pouco sobre a história, o gênero e o que o leitor pode esperar."
          defaultValue={""}
        />
      </div>
      <button className="botao_enviar" type="submit">
        Enviar livro
      </button>
    </form>
  </section>
  <aside className="box_painel">
    <p className="sobretitulo">Um bom livro é só o começo</p>
    <h2>
      Entre. Sua próxima
      <br />
      história espera por você.
    </h2>
    <p className="texto_apoio">
      Reencontre sua biblioteca, descubra novas vozes e siga perto de quem
      escreve.
    </p>
    <div className="box_circulo">
      <img
        src={Livro}
        alt="Capa do livro A casa das marés, de Helena Duarte"
        />
    </div>
    <div className="painel_rodape">
      <div>
        <p className="painel_frase">Histórias que ficam com a gente.</p>
        <p className="painel_detalhe">Da nossa mesa de leitura para a sua.</p>
      </div>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        >
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    </div>
  </aside>
</main>
  
  
  );
}