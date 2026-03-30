import { useEffect, useState } from "react";
import { createProduct, getProducts } from "../services/productService";

const initialForm = {
  nome: "",
  descricao: "",
  categoria: "",
  preco: "",
  estoque: "",
};

const categorias = [
  { value: "", label: "Selecione uma categoria" },
  { value: "Eletronicos", label: "Eletrônicos" },
  { value: "Alimentos", label: "Alimentos" },
  { value: "Vestuario", label: "Vestuário" },
  { value: "Casa", label: "Casa" },
  { value: "Outros", label: "Outros" },
];

function formatCurrency(value) {
  const number = Number(value ?? 0);

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(number);
}

function formatCategory(category) {
  const categoryMap = {
    Indefinida: "Indefinida",
    Eletronicos: "Eletrônicos",
    Alimentos: "Alimentos",
    Vestuario: "Vestuário",
    Casa: "Casa",
    Outros: "Outros",
  };

  return categoryMap[category] || category;
}

export default function ProductForm() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    setLoadingProducts(true);

    try {
      const data = await getProducts();
      setProducts(data);
    } catch (error) {
      setMessage(error.message || "Erro ao carregar produtos.");
      setMessageType("error");
    } finally {
      setLoadingProducts(false);
    }
  }

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  }

  function validate() {
    const newErrors = {};

    if (!formData.nome.trim()) {
      newErrors.nome = "O nome é obrigatório.";
    } else if (formData.nome.trim().length > 100) {
      newErrors.nome = "O nome deve ter no máximo 100 caracteres.";
    }

    if (formData.descricao.trim().length > 500) {
      newErrors.descricao = "A descrição deve ter no máximo 500 caracteres.";
    }

    if (!formData.categoria) {
      newErrors.categoria = "Selecione uma categoria.";
    }

    if (!formData.preco || Number(formData.preco) <= 0) {
      newErrors.preco = "O preço deve ser maior que 0.";
    }

    if (formData.estoque === "" || Number(formData.estoque) < 0) {
      newErrors.estoque = "O estoque deve ser maior ou igual a 0.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setMessage("");
    setMessageType("");

    if (!validate()) {
      return;
    }

    setLoading(true);

    try {
      const payload = {
        nome: formData.nome.trim(),
        descricao: formData.descricao.trim() || null,
        categoria: formData.categoria,
        preco: Number(formData.preco),
        estoque: Number(formData.estoque),
      };

      await createProduct(payload);
      await loadProducts();

      setMessage("Produto cadastrado com sucesso.");
      setMessageType("success");
      setFormData(initialForm);
      setErrors({});
    } catch (error) {
      setMessage(error.message || "Erro ao cadastrar produto.");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">
      <div className="container">
        <div className="card">
          <h1>Cadastro de Produto</h1>
          <p className="subtitle">
            Interface React consumindo os endpoints da API em .NET
          </p>

          <form onSubmit={handleSubmit} className="form">
            <div className="form-group">
              <label htmlFor="nome">Nome</label>
              <input
                id="nome"
                name="nome"
                type="text"
                value={formData.nome}
                onChange={handleChange}
                placeholder="Digite o nome do produto"
                maxLength={100}
              />
              {errors.nome && <span className="error-text">{errors.nome}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="descricao">Descrição</label>
              <textarea
                id="descricao"
                name="descricao"
                value={formData.descricao}
                onChange={handleChange}
                placeholder="Digite a descrição do produto"
                rows="4"
                maxLength={500}
              />
              {errors.descricao && (
                <span className="error-text">{errors.descricao}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="categoria">Categoria</label>
              <select
                id="categoria"
                name="categoria"
                value={formData.categoria}
                onChange={handleChange}
              >
                {categorias.map((categoria) => (
                  <option key={categoria.value} value={categoria.value}>
                    {categoria.label}
                  </option>
                ))}
              </select>
              {errors.categoria && (
                <span className="error-text">{errors.categoria}</span>
              )}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="preco">Preço</label>
                <input
                  id="preco"
                  name="preco"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.preco}
                  onChange={handleChange}
                  placeholder="0,00"
                />
                {errors.preco && (
                  <span className="error-text">{errors.preco}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="estoque">Estoque</label>
                <input
                  id="estoque"
                  name="estoque"
                  type="number"
                  min="0"
                  value={formData.estoque}
                  onChange={handleChange}
                  placeholder="0"
                />
                {errors.estoque && (
                  <span className="error-text">{errors.estoque}</span>
                )}
              </div>
            </div>

            <button type="submit" disabled={loading}>
              {loading ? "Salvando..." : "Cadastrar produto"}
            </button>

            {message && <div className={`message ${messageType}`}>{message}</div>}
          </form>
        </div>

        <div className="card">
          <div className="list-header">
            <h2>Produtos cadastrados</h2>
            <button
              type="button"
              className="secondary-button"
              onClick={loadProducts}
              disabled={loadingProducts}
            >
              {loadingProducts ? "Atualizando..." : "Atualizar lista"}
            </button>
          </div>

          {loadingProducts ? (
            <p className="empty-state">Carregando produtos...</p>
          ) : products.length === 0 ? (
            <p className="empty-state">Nenhum produto cadastrado até o momento.</p>
          ) : (
            <div className="product-grid">
              {products.map((product) => (
                <div key={product.id} className="product-card">
                  <div className="product-card-header">
                    <h3>{product.nome}</h3>
                    <span className="category-badge">
                      {formatCategory(product.categoria)}
                    </span>
                  </div>

                  <p className="product-description">
                    {product.descricao || "Sem descrição informada."}
                  </p>

                  <div className="product-info">
                    <span>
                      <strong>Preço:</strong> {formatCurrency(product.preco)}
                    </span>
                    <span>
                      <strong>Estoque:</strong> {product.estoque}
                    </span>
                  </div>

                  {product.dataCriacao && (
                    <span className="product-date">
                      Criado em:{" "}
                      {new Date(product.dataCriacao).toLocaleString("pt-BR")}
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}