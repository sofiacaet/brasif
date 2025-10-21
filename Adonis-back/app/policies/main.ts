export const policies = {
  ClientePolicy: () => import('#policies/cliente_policy'),
  ExtratoPolicy: () => import('#policies/extrato_policy'),
  ContaPolicy: () => import('#policies/conta_policy'),
  AplicacoesPolicy: () => import('#policies/aplicacoes'),
}