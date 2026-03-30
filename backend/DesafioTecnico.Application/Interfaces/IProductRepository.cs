using DesafioTecnico.Domain.Entities;

namespace DesafioTecnico.Application.Interfaces;

public interface IProductRepository
{
    Task AddAsync(Produto produto);
    Task<IReadOnlyCollection<Produto>> GetAllAsync();
}

