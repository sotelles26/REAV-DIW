function criarCardParticipante(participante, mostrarRemover = false){
    const { id, nome, sugestao } = participante;
    const inicial = nome.charAt(0).toUpperCase();
    return
        <article class="card card-participante h-100 text-center shadow">
            <div class="card-body d-flex flex-column align-items-center gap-2">
                <span class="avatar">${escaparHtml(inicial)}</span>
                <h3 class="card-title card-nome">${escaparHtml(nome)}</h3>
                <></>
            </div>    
        </article>
}