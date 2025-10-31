/* ==========================================================================
   Sistema de Templates JavaScript
   ========================================================================== */

const pageTemplates = {

    /**
     * Template da Página Inicial
     */
    inicio: `
        <div class="container">
            <div id="alert-container"></div> <section id="sobre">
                <h2>Sobre Nossa Organização</h2>
                <p>A ONG Fassini se dedica a ajudar crianças e adolescentes em situação de vulnerabilidade. Fundada em 2025, nosso objetivo é criar um impacto positivo e duradouro na comunidade.</p>
                
                <picture>
                    <source media="(max-width: 750px)" srcset="assets/images/equipe-p.jpg" type="image/jpg">
                    <source media="(max-width: 1050px)" srcset="assets/images/equipe-m.jpg" type="image/jpg">
                    <img src="assets/images/equipe-g.jpg" alt="Nossa equipe" class="responsive-img">
                </picture>
                
                <p>Acreditamos que com solidariedade e esforço conjunto, podemos transformar realidades.</p>
            </section>
        </div>
    `,

    /**
     * Template da Página de Projetos
     */
    projetos: `
        <div class="container">
            <section id="nossos-projetos">
                <h2>Nossos Projetos Sociais</h2>
                <p>Conheça as iniciativas que estamos movendo para mudar o mundo.</p>

                <div class="grid-12" style="margin-top: var(--space-lg);">
                    <div class="col-md-6 col-lg-4">
                        <article class="card">

                        <picture>
                    <source media="(max-width: 750px)" srcset="assets/images/comida-p.jpg" type="image/jpg">
                    <source media="(max-width: 1050px)" srcset="assets/images/comida-m.jpg" type="image/jpg">
                    <img src="assets/images/comida-g.jpg" alt="Distribuição de alimentos" class="responsive-img">
                </picture>

                            <div class="card-content">
                                <h3 class="card-title">Projeto Alimentar</h3>
                                <p class="card-text">Arrecadação e distribuição de cestas básicas.</p>
                                <div class="card-tags">
                                    <span class="badge badge-warning">Urgente</span>
                                    <span class="badge badge-neutral">Comunidade</span>
                                </div>
                            </div>
                            <footer class="card-footer">
                                <a href="#cadastro" class="btn btn-primary" style="width: 100%;">Saiba Mais</a>
                            </footer>
                        </article>
                    </div>

                    <div class="col-md-6 col-lg-4">
                        <article class="card">

                        <picture>
                    <source media="(max-width: 750px)" srcset="assets/images/criancas-p.jpg" type="image/jpg">
                    <source media="(max-width: 1050px)" srcset="assets/images/criancas-m.jpg" type="image/jpg">
                    <img src="assets/images/criancas-g.jpg" alt="Voluntários dando aula" class="responsive-img">
                </picture>

                            <div class="card-content">
                                <h3 class="card-title">Educação e Futuro</h3>
                                <p class="card-text">Aulas de reforço escolar e atividades extracurriculares.</p>
                                <div class="card-tags">
                                    <span class="badge badge-success">Novo</span>
                                    <span class="badge badge-neutral">Educação</span>
                                </div>
                            </div>
                            <footer class="card-footer">
                                <a href="#cadastro" class="btn btn-primary" style="width: 100%;">Seja Voluntário</a>
                            </footer>
                        </article>
                    </div>
                </div>
            </section>
        </div>
    `,

    /**
     * Template da Página de Cadastro
     */
    cadastro: `
        <div class="container">
            <section id="formulario-cadastro">
                <h2>Cadastro de Voluntário</h2>
                <p>Preencha o formulário abaixo. Vamos salvar seus dados no seu navegador para facilitar!</p>
                
                <div id="form-alert-container"></div> 

                <form id="cadastroForm" action="#" method="post" style="margin-top: var(--space-lg);">
                    
                    <fieldset>
                        <legend>Dados Pessoais</legend>
                        
                        <div class="form-group">
                            <label for="nome" class="form-label">Nome Completo:</label>
                            <input type="text" id="nome" name="nome" class="form-input" required minlength="3">
                            <div class="form-error-message" id="error-nome"></div>
                        </div>
                        
                        <div class="form-group">
                            <label for="email" class="form-label">E-mail:</label>
                            <input type="email" id="email" name="email" class="form-input" required>
                            <div class="form-error-message" id="error-email"></div>
                        </div>
                        
                        <div class="grid-12">
                            <div class="form-group col-md-6">
                                <label for="cpf" class="form-label">CPF:</label>
                                <input type="text" id="cpf" name="cpf" class="form-input" required placeholder="000.000.000-00" pattern="\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}">
                                <div class="form-error-message" id="error-cpf"></div>
                            </div>
                            <div class="form-group col-md-6">
                                <label for="telefone" class="form-label">Telefone:</label>
                                <input type="tel" id="telefone" name="telefone" class="form-input" required placeholder="(00) 00000-0000" pattern="\\(\\d{2}\\) \\d{5}-\\d{4}">
                                <div class="form-error-message" id="error-telefone"></div>
                            </div>
                        </div>
                        
                        <div class="form-group">
                            <label for="nascimento" class="form-label">Data de Nascimento:</label>
                            <input type="date" id="nascimento" name="nascimento" class="form-input" required>
                            <div class="form-error-message" id="error-nascimento"></div>
                        </div>
                    </fieldset>

                    <fieldset>
                        <legend>Endereço</legend>

                        <div class="grid-12">
                            <div class="form-group col-md-4">
                                <label for="cep" class="form-label">CEP:</label>
                                <input type="text" id="cep" name="cep" class="form-input" required placeholder="00000-000" pattern="\\d{5}-\\d{3}">
                                <div class="form-error-message" id="error-cep"></div>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="endereco" class="form-label">Endereço (Rua, N°):</label>
                            <input type="text" id="endereco" name="endereco" class="form-input" required>
                            <div class="form-error-message" id="error-endereco"></div>
                        </div>

                        <div class="grid-12">
                            <div class="form-group col-md-8">
                                <label for="cidade" class="form-label">Cidade:</label>
                                <input type="text" id="cidade" name="cidade" class="form-input" required>
                                <div class="form-error-message" id="error-cidade"></div>
                            </div>
                            <div class="form-group col-md-4">
                                <label for="estado" class="form-label">Estado:</label>
                                <input type="text" id="estado" name="estado" class="form-input" required maxlength="2" placeholder="Ex: SP">
                                <div class="form-error-message" id="error-estado"></div>
                            </div>
                        </div>
                    </fieldset>
                    
                    <button type="submit" class="btn btn-primary">Salvar Cadastro</button>
                </form>
            </section>
        </div>
    `
};