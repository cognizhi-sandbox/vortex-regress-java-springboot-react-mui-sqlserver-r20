    create table app_user (
        id bigint not null,
        name nvarchar(200) not null,
        email nvarchar(320) not null,
        primary key (id)
    );

    create table audit_record (
        created_at datetimeoffset(7) not null,
        entry_id bigint not null,
        id bigint identity not null,
        action nvarchar(20) not null,
        request_id nvarchar(64),
        user_id nvarchar(200) not null,
        new_values nvarchar(1000),
        old_values nvarchar(1000),
        primary key (id)
    );

    create table idempotency_key (
        entry_id bigint not null,
        id bigint identity not null,
        key_value nvarchar(64) not null,
        user_id nvarchar(200) not null,
        primary key (id)
    );

    create table locked_week (
        week_start date not null,
        locked_at datetimeoffset(7),
        locked_by nvarchar(200),
        primary key (week_start)
    );

    create table pending_notification (
        attempts int not null,
        entry_id bigint not null,
        id bigint identity not null,
        next_attempt_at datetimeoffset(7) not null,
        status nvarchar(10) not null,
        request_id nvarchar(64),
        user_id nvarchar(200) not null,
        primary key (id)
    );

    create table time_entries (
        entry_date date not null,
        hours numeric(4,2) not null,
        id bigint identity not null,
        user_id nvarchar(200) not null,
        note nvarchar(500),
        primary key (id)
    );

    create table week_lock_audit (
        week_start date not null,
        created_at datetimeoffset(7) not null,
        id bigint identity not null,
        action nvarchar(20) not null,
        actor_user_id nvarchar(200) not null,
        primary key (id)
    );

    alter table app_user 
       add constraint UK1j9d9a06i600gd43uu3km82jw unique (email);

    alter table idempotency_key 
       add constraint UKqg6ecf7dffbsixmi8359s5bqd unique (user_id, key_value);

    create index ix_time_entries_user_date 
       on time_entries (user_id, entry_date);
