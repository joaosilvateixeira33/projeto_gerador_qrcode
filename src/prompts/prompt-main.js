const mainPrompt = [
    {
        name: "select",
        description: "Esolha a ferramenta (1- qrcode) ou (2- password)",
        pattern: /^[1-2]+$/,
        message: "Escolha apenas entre 1 e 2",
        required: true
    }
]