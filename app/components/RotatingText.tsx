export default function RotatingText({ text }: { text: string | string[] }) {
  const currentText = Array.isArray(text) ? text[0] : text
  return <span>{currentText}</span>
}
