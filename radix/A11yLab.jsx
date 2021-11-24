import * as Dialog from '@radix-ui/react-dialog';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';

export default function A11yLab() {
  return (
    <div>
      <h1>Radix primitives</h1>
      <p>Tab, Escape, стрелки в меню — без кастомного «красивого» UI.</p>

      <Dialog.Root>
        <Dialog.Trigger asChild>
          <button type="button">открыть dialog</button>
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="dialog-overlay" />
          <Dialog.Content className="dialog-content" aria-describedby={undefined}>
            <Dialog.Title>Настройки</Dialog.Title>
            <p>Focus trap внутри. Escape закрывает.</p>
            <input aria-label="demo field" placeholder="tab сюда" />
            <Dialog.Close asChild>
              <button type="button" style={{ marginTop: '0.5rem' }}>
                закрыть
              </button>
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <div style={{ marginTop: '1rem' }}>
        <DropdownMenu.Root>
          <DropdownMenu.Trigger asChild>
            <button type="button">меню ▾</button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Content className="menu-content" sideOffset={4}>
            <DropdownMenu.Item className="menu-item">Профиль</DropdownMenu.Item>
            <DropdownMenu.Item className="menu-item">Выход</DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Root>
      </div>
    </div>
  );
}