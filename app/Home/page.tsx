import Header from "@/components/header";
import ProductCard from "@/components/product-card";

const HomePage = () => {
  return (
    <div className="flex flex-col max-w-[1360px] mx-auto">
      <Header />

      <div className="p-4 flex flex-col flex-wrap px-10">
        <div className="mb-3.5 px-12.5">
          <h2 className="text-xl">Produtos Mais Pedidos</h2>
        </div>

        <div className="gap-5 flex items-center justify-center flex-wrap">
          <ProductCard
            productImg="https://swiftbr.vteximg.com.br/arquivos/ids/208740-636-636/618283-pizza-artesanal-calabresa_inn.jpg?v=638870725352100000"
            productName="Pizza Calabresa"
            productPrice="R$ 44,99"
            productRestaurant="La Massa"
          />

          <ProductCard
            productImg="https://swiftbr.vteximg.com.br/arquivos/ids/207855-768-768/618284-pizza-artesanal-de-mussarela_rec.jpg?v=638851842154900000"
            productName="Pizza Mussarela"
            productPrice="R$ 39,99"
            productRestaurant="Bella Pizza"
          />

          <ProductCard
            productImg="https://alegrafoods.com.br/wp-content/uploads/2020/07/pizza-portuguesa-grande.jpg"
            productName="Pizza Portuguesa"
            productPrice="R$ 55,00"
            productRestaurant="Pizzarte"
          />

          <ProductCard
            productImg="https://swiftbr.vteximg.com.br/arquivos/ids/203714-636-636/618062-pizza-de-frango-com-catupiry-seara_1.jpg.jpg?v=638708260014000000"
            productName="P. Frango C/ Catupiry"
            productPrice="R$ 55,00"
            productRestaurant="La Vera Pizza"
          />

          <ProductCard
            productImg="https://www.sabornamesa.com.br/media/k2/items/cache/2c3125eb8597b442fad87e2c031423e6_XL.jpg"
            productName="Pizza Margherita"
            productPrice="R$ 47,00"
            productRestaurant="Fatia Express"
          />

          <ProductCard
            productImg="https://brazveloce.com.br/cdn/shop/products/4queijos_1200x1200.png?v=1662146726"
            productName="Pizza 4 Queijos"
            productPrice="R$ 68,32"
            productRestaurant="Massa Nostra"
          />
        </div>

        <div className="mb-3.5 mt-8 px-12.5">
          <h2 className="text-xl">Produtos Para Você</h2>
        </div>

        <div className="gap-5 flex items-center flex-wrap px-12.5">
          <ProductCard
            productImg="https://caprichosdolar.com.br/wp-content/uploads/2023/04/Pizza-Napolitana-1-500x500.jpg"
            productName="Pizza Napolitana"
            productPrice="R$ 44,99"
            productRestaurant="Santa Forneria"
          />

          <ProductCard
            productImg="https://swiftbr.vteximg.com.br/arquivos/ids/207860/618296-pizza-artesanal-de-pepperon_rec.jpg?v=638851846024500000"
            productName="Pizza Pepperoni"
            productPrice="R$ 54,99"
            productRestaurant="Pizza & Prosa"
          />

          <ProductCard
            productImg="https://gomesdacosta.com.br/wp-content/uploads/2017/04/pizza-de-atum-defumado-alho-poro-e-parmesao-mobile.jpg"
            productName="Pizza Atum"
            productPrice="R$ 58,99"
            productRestaurant="Forno & Sabor"
          />

          <ProductCard
            productImg="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9FcGPZpV8BhQUXVjyjF4cDBItpW_arUlGDg&s"
            productName="Pizza Baiana"
            productPrice="R$ 54,99"
            productRestaurant="Tradição da Fornalha"
          />
        </div>
      </div>
    </div>
  );
};

export default HomePage;
