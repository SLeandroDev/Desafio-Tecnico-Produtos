using DesafioTecnico.Application.Interfaces;
using DesafioTecnico.Domain.Entities;

namespace DesafioTecnico.Infrastructure.Repositories;

public sealed class ProductRepository : IProductRepository
{
    // Armazenamento em memória compartilhado enquanto a aplicação estiver em execução
    private static readonly List<Produto> _produtos = new();

    public Task AddAsync(Produto produto)
    {
        _produtos.Add(produto);
        return Task.CompletedTask;
    }

    public Task<IReadOnlyCollection<Produto>> GetAllAsync()
    {
        return Task.FromResult((IReadOnlyCollection<Produto>)_produtos.ToList());
    }
}

