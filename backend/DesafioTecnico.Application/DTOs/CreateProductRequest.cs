using System.ComponentModel.DataAnnotations;
using DesafioTecnico.Domain.Enums;

namespace DesafioTecnico.Application.DTOs;

public sealed class CreateProductRequest
{
    [Required(ErrorMessage = "O nome é obrigatório.")]
    [MaxLength(100, ErrorMessage = "O nome deve ter no máximo 100 caracteres.")]
    public string Nome { get; init; } = string.Empty;

    [MaxLength(500, ErrorMessage = "A descrição deve ter no máximo 500 caracteres.")]
    public string? Descricao { get; init; }

    public CategoriaProduto Categoria { get; init; }

    [Range(0.01, double.MaxValue, ErrorMessage = "O preço deve ser maior que 0.")]
    public decimal Preco { get; init; }

    [Range(0, int.MaxValue, ErrorMessage = "O estoque deve ser maior ou igual a 0.")]
    public int Estoque { get; init; }
}

