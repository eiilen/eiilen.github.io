import { useWindowStore } from "../store/window";

const WindowHeader = ({ target, title }: { target: string; title: string }) => {
  const { closeWindow } = useWindowStore() as any
  return (
    <div className="rounded-t-lg cursor-default flex items-center bg-linear-to-br from-secondary to-primary dark:from-dark-secondary dark:to-dark-primary border-x-2 border-t-2 dark:border-x-2 dark:border-t-2 text-white text-xl top-0 left-0 px-6 py-3">
        <div className="flex gap-1 text-sm">
            <span>🤍</span>
            <span>🤍</span>
            <span>🤍</span>
        </div>
        <div className="flex ml-2 grow flex-row justify-between">{title}</div>
        <div className="hover:cursor-pointer hover:scale-110" onClick={() => closeWindow(target)}>[x]</div>
    </div>
  )
}

export default WindowHeader