const form = document.querySelector('.formulario');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  document.body.innerHTML += `
    <div style="
      position:fixed;
      inset:0;
      background:rgba(0,0,0,.7);
      display:flex;
      align-items:center;
      justify-content:center;
      z-index:999;
    ">
      <div style="
        background:#0C0E23;
        color:#fff;
        padding:2rem;
        border-radius:16px;
        text-align:center;
        max-width:380px;
        font-family:Poppins;
      ">
        <p>
          Agradecemos pela sugestão! 💙<br>
          Vamos ler com muito carinho.<br><br>
          <strong>Att: Grêmio Estudantil</strong>
        </p>

        <div style="display:flex; flex-direction:column; gap:0.8rem; margin-top:1.2rem;">
          <button onclick="location.href='index.html'" style="background:#FF8A3D;border:none;padding:.7rem;border-radius:30px;cursor:pointer;">
            Página inicial
          </button>

          <button onclick="location.href='projetos.html'" style="background:#6C63FF;border:none;padding:.7rem;border-radius:30px;color:#fff;cursor:pointer;">
            Projetos e eventos
          </button>

          <button onclick="location.href='programação.html'" style="background:#1F3C88;border:none;padding:.7rem;border-radius:30px;color:#fff;cursor:pointer;">
            Programação do dia
          </button>
        </div>
      </div>
    </div>
  `;

  form.reset();
});
