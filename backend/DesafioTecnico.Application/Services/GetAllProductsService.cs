using DesafioTecnico.Application.Interfaces;
using DesafioTecnico.Domain.Entities;

namespace DesafioTecnico.Application.Services;

public sealed class GetAllProductsService
{
    private readonly IProductRepository _productRepository;

    public GetAllProductsService(IProductRepository productRepository)
    {
        _productRepository = productRepository;
    }

    public async Task<IReadOnlyCollection<Produto>> ExecuteAsync()
    {
        return await _productRepository.GetAllAsync();
    }
}