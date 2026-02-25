document.addEventListener('DOMContentLoaded', () => {
    // 1. Accordion Sidebar
    const toggles = document.querySelectorAll('.menu-toggle');
    toggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            e.preventDefault();
            const parentLi = toggle.parentElement;
            parentLi.classList.toggle('open');
        });
    });

    // 2. Smart Guide (Onboarding Inteligente)
    const smartGuideFlow = {
        "index.html": {
            text: "Comece sua jornada aprendendo como acessar o sistema com segurança.",
            linkText: "Como fazer login",
            link: "login/como_logar.html"
        },
        "como_logar.html": {
            text: "Ainda não tem uma conta? Veja como se cadastrar no sistema em poucos passos.",
            linkText: "Como cadastrar",
            link: "como_cadastrar.html"
        },
        "como_cadastrar.html": {
            text: "Conta criada! Agora entenda como funciona o Hub de múltiplas empresas.",
            linkText: "Conhecer o Hub",
            link: "../hub/o_que_e_hub.html"
        },
        "recuperar_senha.html": {
            text: "Senha recuperada! Agora você pode fazer login normalmente no sistema.",
            linkText: "Fazer Login",
            link: "como_logar.html"
        },
        "o_que_e_hub.html": {
            text: "Agora que você conhece o Hub, aprenda a cadastrar sua primeira empresa.",
            linkText: "Criar Empresa",
            link: "criar_empresa.html"
        },
        "criar_empresa.html": {
            text: "Empresa criada! Saiba como gerenciar e editar informações posteriormente.",
            linkText: "Gerenciar Empresa",
            link: "gerenciar_empresa.html"
        },
        "gerenciar_empresa.html": {
            text: "Com a empresa configurada, acesse a tela principal e comece a operar.",
            linkText: "Ir para o Caixa",
            link: "../principal/caixa.html"
        },
        "caixa.html": {
            text: "Após realizar vendas, acompanhe o desempenho em tempo real no Dashboard.",
            linkText: "Ver Dashboard",
            link: "dashboard.html"
        },
        "dashboard.html": {
            text: "Mantenha seu catálogo atualizado para garantir a precisão dos dados.",
            linkText: "Gerenciar Produtos",
            link: "produtos.html"
        },
        "produtos.html": {
            text: "Produtos cadastrados? Agora controle a entrada e saída do seu inventário.",
            linkText: "Gerenciar Estoque",
            link: "estoque.html"
        },
        "estoque.html": {
            text: "Empresa crescendo? Adicione sua equipe e defina permissões de acesso.",
            linkText: "Gerenciar Equipe",
            link: "funcionario.html"
        },
        "funcionario.html": {
            text: "Por fim, aprenda a auditar todas as ações críticas realizadas no sistema.",
            linkText: "Log de Alterações",
            link: "alteracoes.html"
        },
        "alteracoes.html": {
            text: "Parabéns! Você concluiu o treinamento básico. Tudo pronto para operar?",
            linkText: "Voltar ao Início",
            link: "../../index.html"
        }
    };

    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const guideData = smartGuideFlow[currentPage];
    const guideElement = document.getElementById("smart-guide");

    if (guideData && guideElement) {
        guideElement.classList.remove("hidden");
        const textElem = document.getElementById("smart-guide-text");
        const linkElem = document.getElementById("smart-guide-link");

        if (textElem) textElem.innerText = guideData.text;
        if (linkElem) {
            linkElem.innerText = guideData.linkText + " →";
            linkElem.href = guideData.link;
        }
    }
});
