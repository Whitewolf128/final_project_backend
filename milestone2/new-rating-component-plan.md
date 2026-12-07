-- first link
https://www.saikatsamanta.dev/blog/create-star-rating-component-with-react-and-typescript

-- second link
https://dev.to/mdmostafizurrahaman/how-to-make-a-rating-component-with-react-typescript-396p

* What component I Chose?
Star rating component: if the interactive is implemented right the user could rate by hovering over the stars.

** The reason I chose this component? I chose it because I want the user to be able to use a star rating that could either be hovered or coded to show how fun they thought it was to rank a character up.

*** 2 different ways to implement:
from dev:
    Step 1.  Define the props for the component. We will use the following props to customize our components.
    className: a className that can be passed to customize the styling of the component.
    count: the number of stars to display in the rating.
    value: the current value of the rating.
    color: the color of the stars when they are not being hovered over or clicked on.
    hoverColor: the color of the stars when they are being hovered over.
    activeColor: the color of the stars when they are being clicked on.
    size: the size of the stars in pixels.
    edit: a boolean value that determines whether the rating can be edited by the user.
    isHalf: a boolean value that determines whether the rating allows for half-star increments.
    onChange: a callback function that is called when the rating is changed.
    emptyIcon: an icon to be used for empty stars.
    halfIcon: an icon to be used for half stars.
    fullIcon: an icon to be used for full stars.

    In your Rating.tsx file:

interface RatingProps {
  className?: string;
  count: number;
  value: number;
  color?: string;
  hoverColor?: string;
  activeColor?: string;
  size?: number;
  edit?: boolean;
  isHalf?: boolean;
  onChange?: (value: number) => void;
  emptyIcon?: React.ReactElement;
  halfIcon?: React.ReactElement;
  fullIcon?: React.ReactElement;
}

   Step 2: Define the star icon components using svg. You can also use any icon library for that.

interface IconProps {
  size?: number;
  color?: string;
}

const FullStar = ({ size = 24, color = "#000000" }: IconProps) => {
  return (
    <div style={{ color: color }}>
      <svg height={size} viewBox="0 0 24 24">
        <path
          d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
          fill="currentColor"
        />
        <path d="M0 0h24v24H0z" fill="none" />
      </svg>
    </div>
  );
};

const HalfStar = ({ size = 24, color = "#000000" }: IconProps) => {
  return (
    <div style={{ color: color }}>
      <svg height={size} viewBox="0 0 24 24">
        <path
          d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4V6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"
          fill="currentColor"
        />
        <path d="M0 0h24v24H0z" fill="none" />
      </svg>
    </div>
  );
};

const EmptyStar = ({ size = 24, color = "#000000" }: IconProps) => {
  return (
    <div style={{ color: color }}>
      <svg height={size} viewBox="0 0 24 24">
        <path
          d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"
          fill="currentColor"
        />
        <path d="M0 0h24v24H0z" fill="none" />
      </svg>
    </div>
  );
};

Step 4: Now, define the rating component, destruct the props with some default values.

const Rating: React.FC<RatingProps> = ({
  className,
  count,
  value,
  color = "#ffd700",
  hoverColor = "#ffc107",
  activeColor = "#ffc107",
  size = 30,
  edit = false,
  isHalf = true,
  onChange,
  emptyIcon = <EmptyStar />,
  halfIcon = <HalfStar />,
  fullIcon = <FullStar />
}) => {
  return <div></div>
};
Step 5: Next, create a state for our rating component. This state will be used to track the current rating value selected by the user. We will also need to define some methods to update the state when the user interacts with the component.

const [hoverValue, setHoverValue] = useState<number | undefined>(undefined);

const handleMouseMove = (index: number) => {
  if (!edit) {
    return;
  }
  setHoverValue(index);
};

const handleMouseLeave = () => {
  if (!edit) {
    return;
  }
  setHoverValue(undefined);
};

const handleClick = (index: number) => {
  if (!edit) {
    return;
  }
  if (onChange) {
    onChange(index + 1);
  }
};
Step 6: Now we have the props and state set up, you can start rendering the stars for the rating component. For doing this, we will need to use a loop to render the number of stars specified by the count prop. Inside the loop, we need to check whether the current star should be empty, half or full. We should also add the onMouseEnter, onMouseLeave and onClick events along with the size and color to each of these star icon components.

 const stars = [];

  for (let i = 0; i < count; i++) {
    let star: React.ReactElement;
    if (isHalf && value - i > 0 && value - i < 1) {
      star = halfIcon;
    } else if (i < value) {
      star = fullIcon;
    } else {
      star = emptyIcon;
    }

    if (hoverValue !== undefined) {
      if (i <= hoverValue) {
        star = fullIcon;
      }
    }

    stars.push(
      <div
        key={i}
        style={{ cursor: "pointer" }}
        onMouseMove={() => handleMouseMove(i)}
        onMouseLeave={handleMouseLeave}
        onClick={() => handleClick(i)}
      >
        {React.cloneElement(star, {
          size: size,
          color: i <= Number(hoverValue) ? hoverColor : i < value ? activeColor : color,
        })}
      </div>
    );
  }

 return <div className={`rating ${className}`}>{stars}</div>;
Step 7: Finally, export the component so that it can be used in other parts of application. Here is an example use of our rating component:

import React from "react";
import Rating from "./Rating";

export default function App() {
  const [rating, setRating] = React.useState(0);

  return (
    <div className="App">
      <div>
        <h3>Editable</h3>
        <Rating
          count={5}
          value={rating}
          edit={true}
          onChange={(value) => setRating(value)}
        />
        <p>
          <b>Value: </b>
          {rating} stars
        </p>
      </div>
    </div>
    );
    }

from the saikat:
    create

        1. syled with css 
        // Star.tsx
        import React from "react";
        export const Star = ({ rating, maxRating, onRate }) => {
            return (
                <div className="star_container">
                    {Array(maxRating)
                    .fill(null)
                    .map((el, i) => (
                    <div
                        className="star"
                        onClick={() => {
                            onRate?.(i + 1);
                        }}
                        style={{
                            fill: rating > i ? "var(--color)" : undefined,
                        }}
                    >
                        <svg height="25" width="23" data-rating="1">
                            <polygon points="9.9, 1.1, 3.3, 21.78, 19.8, 8.58, 0, 8.58, 16.5, 21.78" />
                        </svg>
                    </div>
                    ))}
                </div>
            );
        };
        
        styled with js:
        // Star.tsx
import React from "react";
export const StarWithJS = ({ rating, maxRating, onRate }) => {
  const [hoverVal, setHoverVal] = React.useState(0);
  return (
    <div style={{ display: "flex" }}>
      {Array(maxRating)
        .fill(null)
        .map((el, i) => (
          <div
            onClick={() => {
              onRate?.(i + 1);
            }}
            style={{
              fill: rating > i || hoverVal > i ? "orange" : undefined
            }}
            onMouseEnter={() => {
              setHoverVal(i + 1);
            }}
            onMouseLeave={() => {
              setHoverVal(0);
            }}
          >
            <svg height="25" width="23" data-rating="1">
              <polygon points="9.9, 1.1, 3.3, 21.78, 19.8, 8.58, 0, 8.58, 16.5, 21.78" />
            </svg>
          </div>
        ))}
    </div>
  );
};

Styling the star rating:
    /* styles.css */
* {
  --color: orange;
}
.App {
  font-family: sans-serif;
  text-align: center;
}
.star_container {
  display: flex;
}
.star_container:hover .star {
  fill: var(--color);
}
.star_container:hover .star:hover ~ .star {
  fill: initial;
}

Implementing the star rating
// src/App.tsx
import React from "react";
import { Star, StarWithJS } from "./Star";
import "./styles.css";
export default function App() {
  const [rating, setRating] = React.useState(0);
  return (
    <div className="App" style={{ display: "flex", flexDirection: "column" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-evenly"
        }}
      >
        <p>With CSS</p>
        <Star maxRating={5} rating={rating} onRate={setRating} />
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-evenly"
        }}
      >
        <p>With JS</p>
        <StarWithJS maxRating={5} rating={rating} onRate={setRating} />
      </div>
    </div>
  );
}

npm start

use the 2 code sandboxs in the 2 site links to further implement.
