const Review = async () => {
  await new Promise((resolve) =>
    setTimeout(() => {
      resolve(undefined);
    }, 4000)
  );
  return <div>Review</div>;
};

export default Review;
