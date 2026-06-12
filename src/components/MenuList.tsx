import MenuItem from './MenuItem';

function MenuList({ foodList }) {

//   console.log(foodList);

  return (
    <>
        {/* render a MenuItem component for each element of the foodItems array */}
          {
              foodList.map((element) => (
                  <MenuItem key={element.id} foodItems={element} />
              ))
          }
    </>
  );
}

export default MenuList;