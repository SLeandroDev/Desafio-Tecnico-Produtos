using DesafioTecnico.Application.DTOs;
using DesafioTecnico.Application.Services;
using Microsoft.AspNetCore.Mvc;

namespace DesafioTecnico.Api.Controllers;

[ApiController]
[Route("[controller]")]
public sealed class ProdutoController : ControllerBase
{
    private readonly CreateProductService _createProductService;
    private readonly GetAllProductsService _getAllProductsService;

    public ProdutoController(CreateProductService createProductService, GetAllProductsService getAllProductsService)
    {
        _createProductService = createProductService;
        _getAllProductsService = getAllProductsService;
    }

    [HttpPost]
    public async Task<IActionResult> Post([FromBody] CreateProductRequest request)
    {
        if (!ModelState.IsValid)
        {
            return ValidationProblem(ModelState);
        }

        var produto = await _createProductService.ExecuteAsync(request);

        return CreatedAtAction(
            nameof(Post),
            new { id = produto.Id },
            produto);
    }

    [HttpGet]
    public async Task<IActionResult> Get()
    {
        var produtos = await _getAllProductsService.ExecuteAsync();
        return Ok(produtos);
    }
}

