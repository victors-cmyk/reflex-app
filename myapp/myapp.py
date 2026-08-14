"""Demo Reflex app with interactive components for Playwright testing."""

import reflex as rx

from rxconfig import config


class State(rx.State):
    """App state used by the demo page."""

    count: int = 0
    name: str = ""
    todos: list[str] = []

    def increment(self) -> None:
        self.count += 1

    def decrement(self) -> None:
        self.count -= 1

    def reset_counter(self) -> None:
        self.count = 0

    def update_name(self, value: str) -> None:
        self.name = value

    def add_todo(self) -> None:
        if self.name.strip():
            self.todos.append(self.name.strip())
            self.name = ""


def counter() -> rx.Component:
    return rx.vstack(
        rx.heading("Counter", size="4"),
        rx.hstack(
            rx.button("Decrement", on_click=State.decrement, id="decrement"),
            rx.text(State.count, id="count"),
            rx.button("Increment", on_click=State.increment, id="increment"),
            rx.button("Reset", on_click=State.reset_counter, id="reset"),
        ),
        spacing="3",
    )


def todo_form() -> rx.Component:
    return rx.vstack(
        rx.heading("Todo list", size="4"),
        rx.hstack(
            rx.input(
                placeholder="Add a todo...",
                on_change=State.update_name,
                value=State.name,
                id="todo-input",
            ),
            rx.button("Add", on_click=State.add_todo, id="add-todo"),
        ),
        rx.foreach(State.todos, lambda todo: rx.list_item(todo)),
        spacing="3",
    )


def index() -> rx.Component:
    return rx.container(
        rx.color_mode.button(position="top-right"),
        rx.vstack(
            rx.heading("Welcome to Reflex!", size="9"),
            rx.text(
                "Get started by editing ",
                rx.code(f"{config.app_name}/{config.app_name}.py"),
                size="5",
            ),
            rx.divider(),
            counter(),
            rx.divider(),
            todo_form(),
            rx.divider(),
            rx.link("About this app", href="/about"),
            spacing="5",
            justify="center",
            min_height="85vh",
        ),
    )


def about() -> rx.Component:
    return rx.container(
        rx.color_mode.button(position="top-right"),
        rx.vstack(
            rx.heading("About", size="8"),
            rx.text("This demo app is driven by Playwright end-to-end tests."),
            rx.link("Back home", href="/"),
            spacing="5",
            justify="center",
            min_height="85vh",
        ),
    )


app = rx.App()
app.add_page(index)
app.add_page(about, route="/about")
