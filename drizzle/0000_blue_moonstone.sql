CREATE TABLE `pomodoro_sessions` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`task_id` integer,
	`type` text NOT NULL,
	`duration_minutes` integer NOT NULL,
	`completed_at` integer NOT NULL,
	FOREIGN KEY (`task_id`) REFERENCES `tasks`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `tasks` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`title` text NOT NULL,
	`status` text DEFAULT 'todo' NOT NULL,
	`estimated_pomodoros` integer DEFAULT 1 NOT NULL,
	`completed_pomodoros` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL
);
