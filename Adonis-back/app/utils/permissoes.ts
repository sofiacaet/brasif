export const permissions = [
  {
    listCliente: false,
    viewCliente: false,
    createCliente: false,
    editCliente: false,
    deleteCliente: false,

    listConta: false,
    viewConta: false,
    createConta: false,
    editConta: false,
    deleteConta: false,

    listExtrato: false,
    viewExtrato: false,
    createExtrato: false,
    editExtrato: false,
    deleteExtrato: false,

    listAplicacoes: false,
    viewAplicacoes: false,
    createAplicacoes: false,
    editAplicacoes: false,
    deleteAplicacoes: false,
  },
  // Papel 1: Gerente
  {
    listCliente: true,
    viewCliente: true,
    createCliente: true,
    editCliente: true,
    deleteCliente: true,

    listConta: true,
    viewConta: true,
    createConta: true,
    editConta: true,
    deleteConta: true,

    listExtrato: true,
    viewExtrato: true,
    createExtrato: false,
    editExtrato: true,
    deleteExtrato: true,

    listAplicacoes: true,
    viewAplicacoes: true,
    createAplicacoes: false,
    editAplicacoes: true,
    deleteAplicacoes: true,
  },
  // Papel 2: Cliente
  {
    listCliente: true,
    viewCliente: true,
    createCliente: false,
    editCliente: false,
    deleteCliente: false,

    listConta: true,
    viewConta: true,
    createConta: false,
    editConta: false,
    deleteConta: false,

    listExtrato: true,
    viewExtrato: true,
    createExtrato: true,
    editExtrato: false,
    deleteExtrato: false,

    listAplicacoes: true,
    viewAplicacoes: true,
    createAplicacoes: true,
    editAplicacoes: false,
    deleteAplicacoes: false,
  },
]