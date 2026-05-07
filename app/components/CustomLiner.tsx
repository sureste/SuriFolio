interface CustomLinerProps {
  children: React.ReactNode;
}

const CustomLiner = (props: CustomLinerProps) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "14px",
      }}
    >
      {props.children}
      <hr className="w-full border-t border-gray-300" />
    </div>
  );
};

export default CustomLiner;
