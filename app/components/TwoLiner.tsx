interface TwoLinerProps {
  columnOneTitle: string;
  columnOneText: string;
  columnTwoTitle: string;
  columnTwoText: string;
}

const TwoLiner = (props: TwoLinerProps) => {
  return (
    <>
   
    <div className="grid grid-cols-[1fr_auto_1fr] gap-8 items-stretch">
        <div>
            <h2 className="text-md font-semibold mb-2">{props.columnOneTitle}</h2>
      <p className="text-sm text-start">
        {props.columnOneText}
      </p>
        </div>
      <div className="w-px self-stretch bg-gray-300" />
      <div>
        <h2 className="text-md font-semibold mb-2">{props.columnTwoTitle}</h2>
        <p className="text-sm text-start">
          {props.columnTwoText}
        </p>
      </div>
    </div>
     <hr className="w-full border-t border-gray-300" />
    </>
  );
};

export default TwoLiner;
