using DesafioTecnico.Application.Interfaces;
using DesafioTecnico.Application.DTOs;
using DesafioTecnico.Domain.Entities;

namespace DesafioTecnico.Application.Services;

public sealed class CreateProductService
{
    private readonly IProductRepository _productRepository;

    public CreateProductService(IProductRepository productRepository)
    {
        _productRepository = productRepository;
    }

    public async Task<Produto> ExecuteAsync(CreateProductRequest request)
    {
        var produto = new Produto
        {
            Id = Guid.NewGuid(),
            Nome = request.Nome,
            Descricao = request.Descricao ?? string.Empty,
            Categoria = request.Categoria,
            Preco = request.Preco,
            Estoque = request.Estoque,
            DataCriacao = DateTime.UtcNow
        };

        await _productRepository.AddAsync(produto);

        return produto;
    }
}

