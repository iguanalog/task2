interface HelloCardProps {
    name: string;
    age: number;
};
export default function HelloCard(props: HelloCardProps) {
  return (
    <>
    <div>Hello {props.name}</div>
    <div>you are {props.age} old</div>
    </>
  );
}
