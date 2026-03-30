const API_URL = "https://localhost:7152/Produto";

async function handleResponse(response, defaultMessage) {
  if (!response.ok) {
    let errorMessage = defaultMessage;

    try {
      const errorData = await response.json();

      if (errorData?.errors) {
        const messages = Object.values(errorData.errors).flat();
        errorMessage = messages.join(" ");
      } else if (errorData?.title) {
        errorMessage = errorData.title;
      }
    } catch {
      // mantém mensagem padrão
    }

    throw new Error(errorMessage);
  }

  if (response.status === 204) {
    return null;
  }

  return await response.json();
}

export async function createProduct(product) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(product),
  });

  return await handleResponse(response, "Erro ao cadastrar produto.");
}

export async function getProducts() {
  const response = await fetch(API_URL, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  return await handleResponse(response, "Erro ao buscar produtos.");
}