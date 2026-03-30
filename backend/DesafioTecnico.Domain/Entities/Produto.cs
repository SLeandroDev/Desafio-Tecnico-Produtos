namespace DesafioTecnico.Domain.Entities;

using DesafioTecnico.Domain.Enums;

public sealed class Produto
{
    public Guid Id { get; init; }
    public string Nome { get; init; } = string.Empty;
    public string Descricao { get; init; } = string.Empty;
    public CategoriaProduto Categoria { get; init; }
    public decimal Preco { get; init; }
    public int Estoque { get; init; }
    public DateTime DataCriacao { get; init; }
}

