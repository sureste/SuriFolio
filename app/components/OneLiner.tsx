interface OneLinerProps{
    text: string;
}

const OneLiner = (props: OneLinerProps) => {
  return (
    <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
    }} >
    <h1 className="text-xl font-bold">About</h1>
      <p className="text-sm text-start w-[80%]">
        {props.text}
      </p>
      <hr className="w-full border-t border-gray-300" />
    </div>
  );
};

export default OneLiner;
