import LinkButton from "../ui/LinkButton";
function EmptyCart() {
  return (
    <div>
      <LinkButton path="/menu">&larr; Back to Menu</LinkButton>

      <p>Your cart is still empty. Start adding some pizzas :)</p>
    </div>
  );
}

export default EmptyCart;
