const Product = async () => {
  await new Promise((resolve) =>
    setTimeout(() => {
      resolve(undefined);
    }, 2000)
  );
  return <div>Product</div>;
};

export default Product;
